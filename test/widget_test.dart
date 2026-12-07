import 'package:material_ui/material_ui.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';
import 'package:hindu/main.dart';
import 'package:hindu/verses.dart';

void main() {
  setUp(() => SharedPreferences.setMockInitialValues({}));

  testWidgets('GitaLock opens on the daily verse screen', (tester) async {
    await tester.pumpWidget(const GitaLockApp());
    await tester.pumpAndSettle();
    expect(find.text('GitaLock'), findsOneWidget);
    expect(find.text('A moment of\nwisdom.'), findsOneWidget);
    expect(find.textContaining('गीता '), findsOneWidget);
  });

  testWidgets('Today screen offers Android wallpaper setup', (tester) async {
    await tester.pumpWidget(const GitaLockApp());
    await tester.pumpAndSettle();
    await tester.scrollUntilVisible(
      find.text('Set up live wallpaper'),
      200,
      scrollable: find.byType(Scrollable).first,
    );
    expect(find.text('Set up live wallpaper'), findsOneWidget);
  });

  testWidgets('Gita tab shows the offline verse library', (tester) async {
    await tester.pumpWidget(const GitaLockApp());
    await tester.pumpAndSettle();
    await tester.tap(find.text('Gita').last);
    await tester.pumpAndSettle();
    expect(find.text('गीता संग्रह'), findsOneWidget);
    expect(gitaVerses.length, 700);
    expect(find.text('गीता 1.1'), findsOneWidget);
  });

  testWidgets('Gita theme filters show verses for the selected theme', (
    tester,
  ) async {
    await tester.pumpWidget(const GitaLockApp());
    await tester.pumpAndSettle();
    await tester.tap(find.text('Gita').last);
    await tester.pumpAndSettle();

    final firstBhaktiVerse = gitaVerses.firstWhere(
      (verse) => verse.theme == 'भक्ति',
    );
    await tester.tap(find.widgetWithText(ChoiceChip, 'भक्ति'));
    await tester.pumpAndSettle();

    expect(find.text(firstBhaktiVerse.reference), findsOneWidget);
    expect(find.text('गीता 1.1'), findsNothing);
  });

  testWidgets('A verse can be saved locally', (tester) async {
    await tester.pumpWidget(const GitaLockApp());
    await tester.pumpAndSettle();
    await tester.tap(find.text('Gita').last);
    await tester.pumpAndSettle();
    await tester.tap(find.byIcon(Icons.bookmark_border_rounded).first);
    await tester.pumpAndSettle();
    await tester.tap(find.text('Saved').last);
    await tester.pumpAndSettle();
    expect(find.text('Kept close.'), findsOneWidget);
    expect(find.text('गीता 1.1'), findsOneWidget);
  });
}
