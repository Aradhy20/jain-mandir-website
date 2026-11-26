<?php

namespace Tests\Unit;

use App\Services\YouTubeUrlParser;
use PHPUnit\Framework\TestCase;

class YouTubeUrlParserTest extends TestCase
{
    /**
     * Test extraction for the four verified task URLs.
     */
    public function test_extracts_four_verified_youtube_urls(): void
    {
        // Video 1
        $this->assertEquals(
            '0dFqp79ILWY',
            YouTubeUrlParser::extractVideoId('https://www.youtube.com/watch?v=0dFqp79ILWY')
        );

        // Video 2 (Short youtu.be format)
        $this->assertEquals(
            '0Moe_swtpek',
            YouTubeUrlParser::extractVideoId('https://youtu.be/0Moe_swtpek')
        );

        // Video 3
        $this->assertEquals(
            '9DRWQB8HX4k',
            YouTubeUrlParser::extractVideoId('https://www.youtube.com/watch?v=9DRWQB8HX4k')
        );

        // Video 4
        $this->assertEquals(
            'cEH4Bn6mNI4',
            YouTubeUrlParser::extractVideoId('https://www.youtube.com/watch?v=cEH4Bn6mNI4')
        );
    }

    /**
     * Test various valid YouTube formats (shorts, embed, mobile, query params).
     */
    public function test_extracts_various_valid_formats(): void
    {
        $this->assertEquals(
            '0dFqp79ILWY',
            YouTubeUrlParser::extractVideoId('https://www.youtube.com/shorts/0dFqp79ILWY')
        );

        $this->assertEquals(
            '0dFqp79ILWY',
            YouTubeUrlParser::extractVideoId('https://www.youtube.com/embed/0dFqp79ILWY')
        );

        $this->assertEquals(
            '0dFqp79ILWY',
            YouTubeUrlParser::extractVideoId('https://m.youtube.com/watch?v=0dFqp79ILWY')
        );

        $this->assertEquals(
            '0Moe_swtpek',
            YouTubeUrlParser::extractVideoId('https://youtu.be/0Moe_swtpek?si=test12345&t=30')
        );

        $this->assertEquals(
            '0dFqp79ILWY',
            YouTubeUrlParser::extractVideoId('https://www.youtube-nocookie.com/embed/0dFqp79ILWY')
        );
    }

    /**
     * Test rejection of invalid, malformed, or untrusted URLs.
     */
    public function test_rejects_untrusted_and_malformed_urls(): void
    {
        // Malicious or untrusted domains
        $this->assertNull(YouTubeUrlParser::extractVideoId('https://evil-site.com/watch?v=0dFqp79ILWY'));
        $this->assertNull(YouTubeUrlParser::extractVideoId('https://vimeo.com/123456789'));
        $this->assertNull(YouTubeUrlParser::extractVideoId('https://notyoutube.com/0dFqp79ILWY'));

        // XSS and dangerous protocols
        $this->assertNull(YouTubeUrlParser::extractVideoId('javascript:alert(1)'));
        $this->assertNull(YouTubeUrlParser::extractVideoId('data:text/html,<script>alert(1)</script>'));
        $this->assertNull(YouTubeUrlParser::extractVideoId('<script>alert("xss")</script>'));

        // Invalid lengths or characters
        $this->assertNull(YouTubeUrlParser::extractVideoId('https://www.youtube.com/watch?v=short'));
        $this->assertNull(YouTubeUrlParser::extractVideoId('https://www.youtube.com/watch?v=waytoolongvideoid123456'));
        $this->assertNull(YouTubeUrlParser::extractVideoId('https://www.youtube.com/watch?v=invalid@char'));
        $this->assertNull(YouTubeUrlParser::extractVideoId(''));
        $this->assertNull(YouTubeUrlParser::extractVideoId('    '));
    }

    /**
     * Test generation of embed and thumbnail URLs.
     */
    public function test_generates_safe_embed_and_thumbnail_urls(): void
    {
        $id = '0dFqp79ILWY';

        $this->assertEquals(
            'https://www.youtube-nocookie.com/embed/0dFqp79ILWY?rel=0&modestbranding=1',
            YouTubeUrlParser::generateEmbedUrl($id, true)
        );

        $this->assertEquals(
            'https://www.youtube.com/embed/0dFqp79ILWY?rel=0&modestbranding=1',
            YouTubeUrlParser::generateEmbedUrl($id, false)
        );

        $this->assertEquals(
            'https://img.youtube.com/vi/0dFqp79ILWY/hqdefault.jpg',
            YouTubeUrlParser::generateThumbnailUrl($id)
        );

        // Invalid IDs should return null
        $this->assertNull(YouTubeUrlParser::generateEmbedUrl('invalid'));
        $this->assertNull(YouTubeUrlParser::generateThumbnailUrl('invalid'));
    }

    /**
     * Test user-supplied video iKkcjN7Lass and channel @ganinigyanmatimataji extraction.
     */
    public function test_extracts_supplied_video_and_channel_identifiers(): void
    {
        $this->assertEquals(
            'iKkcjN7Lass',
            YouTubeUrlParser::extractVideoId('https://youtu.be/iKkcjN7Lass?si=jp0GQjXKuzat9U7q')
        );

        $handle = YouTubeUrlParser::extractChannelIdentifier('https://youtube.com/@ganinigyanmatimataji?si=i0nWj1o3ZJ2vtIr9');
        $this->assertEquals(['type' => 'handle', 'value' => '@ganinigyanmatimataji'], $handle);

        $chan = YouTubeUrlParser::extractChannelIdentifier('https://www.youtube.com/channel/UCIx1EruNGcALWLtX2ILWAtQ');
        $this->assertEquals(['type' => 'channel_id', 'value' => 'UCIx1EruNGcALWLtX2ILWAtQ'], $chan);

        $this->assertTrue(YouTubeUrlParser::isValidChannelId('UCIx1EruNGcALWLtX2ILWAtQ'));
        $this->assertFalse(YouTubeUrlParser::isValidChannelId('invalid-id'));
        $this->assertNull(YouTubeUrlParser::extractChannelIdentifier('https://evil.com/@ganinigyanmatimataji'));
    }
}
