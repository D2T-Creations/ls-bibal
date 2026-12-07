import 'dart:async';

import 'package:material_ui/material_ui.dart';
import 'package:just_audio/just_audio.dart';

import 'verses.dart';

const _audioBaseUrl =
    'https://raw.githubusercontent.com/D2T-Creations/ls-bibal/main/audio';

/// Streams the Sanskrit recitation for one verse from the public audio repo.
/// Audio stays remote and is not bundled into the Flutter application.
class GitaAudioPlayer extends StatefulWidget {
  const GitaAudioPlayer({super.key, required this.verse});

  final Verse verse;

  static String audioUrlForReference(String reference) {
    final match = RegExp(r'(\d+)\.(\d+)').firstMatch(reference);
    if (match == null) {
      throw FormatException('Invalid Gita verse reference: $reference');
    }
    return '$_audioBaseUrl/${match.group(1)}.${match.group(2)}.mp3';
  }

  @override
  State<GitaAudioPlayer> createState() => _GitaAudioPlayerState();
}

class _GitaAudioPlayerState extends State<GitaAudioPlayer> {
  late final AudioPlayer _player;
  bool _loading = false;
  String? _error;
  String? _loadedReference;

  @override
  void initState() {
    super.initState();
    _player = AudioPlayer();
  }

  @override
  void didUpdateWidget(covariant GitaAudioPlayer oldWidget) {
    super.didUpdateWidget(oldWidget);
    if (oldWidget.verse.reference != widget.verse.reference) {
      _player.stop();
      setState(() {
        _loading = false;
        _error = null;
        _loadedReference = null;
      });
    }
  }

  Future<void> _togglePlayback() async {
    if (_loading) return;
    setState(() => _error = null);

    try {
      if (_player.playing) {
        await _player.pause();
        return;
      }

      if (_player.processingState == ProcessingState.completed) {
        await _player.seek(Duration.zero);
      }

      if (_loadedReference != widget.verse.reference) {
        setState(() => _loading = true);
        await _player.setUrl(
          GitaAudioPlayer.audioUrlForReference(widget.verse.reference),
        );
        _loadedReference = widget.verse.reference;
      }

      if (!mounted) return;
      setState(() => _loading = false);
      await _player.play();
    } catch (error) {
      if (!mounted) return;
      setState(() {
        _loading = false;
        _error =
            'ऑडियो नहीं चल सका। इंटरनेट कनेक्शन जाँचें और फिर प्रयास करें।';
      });
    }
  }

  @override
  void dispose() {
    unawaited(_player.dispose());
    super.dispose();
  }

  @override
  Widget build(BuildContext context) => StreamBuilder<PlayerState>(
    stream: _player.playerStateStream,
    builder: (context, snapshot) {
      final isPlaying = snapshot.data?.playing ?? false;
      final completed =
          snapshot.data?.processingState == ProcessingState.completed;

      return Container(
        padding: const EdgeInsets.all(15),
        decoration: BoxDecoration(
          color: const Color(0xFFF5E6CC),
          borderRadius: BorderRadius.circular(16),
        ),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              children: [
                const Icon(Icons.graphic_eq, color: Color(0xFF5A2A18)),
                const SizedBox(width: 9),
                const Expanded(
                  child: Text(
                    'संस्कृत श्लोक सुनें',
                    style: TextStyle(
                      fontWeight: FontWeight.bold,
                      color: Color(0xFF3A1A0F),
                    ),
                  ),
                ),
                IconButton.filledTonal(
                  tooltip: isPlaying ? 'Pause recitation' : 'Play recitation',
                  onPressed: _loading ? null : _togglePlayback,
                  icon: _loading
                      ? const SizedBox(
                          width: 19,
                          height: 19,
                          child: CircularProgressIndicator(strokeWidth: 2),
                        )
                      : Icon(
                          isPlaying && !completed
                              ? Icons.pause_rounded
                              : Icons.play_arrow_rounded,
                        ),
                ),
              ],
            ),
            if (isPlaying || completed)
              StreamBuilder<Duration>(
                stream: _player.positionStream,
                builder: (context, positionSnapshot) =>
                    StreamBuilder<Duration?>(
                      stream: _player.durationStream,
                      builder: (context, durationSnapshot) {
                        final duration = durationSnapshot.data ?? Duration.zero;
                        final position = positionSnapshot.data ?? Duration.zero;
                        final progress = duration.inMilliseconds == 0
                            ? 0.0
                            : (position.inMilliseconds /
                                      duration.inMilliseconds)
                                  .clamp(0.0, 1.0);
                        return LinearProgressIndicator(value: progress);
                      },
                    ),
              ),
            if (_error != null) ...[
              const SizedBox(height: 5),
              Text(
                _error!,
                style: const TextStyle(fontSize: 12, color: Color(0xFF9B2C20)),
              ),
            ],
            const SizedBox(height: 2),
            const Text(
              'चलाने के लिए इंटरनेट कनेक्शन आवश्यक है।',
              style: TextStyle(fontSize: 11, color: Color(0xFF6D5848)),
            ),
          ],
        ),
      );
    },
  );
}
