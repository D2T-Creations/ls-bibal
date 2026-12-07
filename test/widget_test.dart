import 'package:material_ui/material_ui.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';
import 'package:hindu/main.dart';

void main() {
  setUp(() => SharedPreferences.setMockInitialValues({}));

  testWidgets('GitaLock opens on the daily verse screen', (tester) async {
    await tester.pumpWidget(const GitaLockApp());
    await tester.pumpAndSettle();
    expect(find.text('GitaLock'), findsOneWidget);
    expect(find.text('A moment of\nwisdom.'), findsOneWidget);
    expect(find.text('YOUR DAILY RHYTHM'), findsOneWidget);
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
    expect(find.text('Gita library'), findsOneWidget);
    expect(find.text('Gita 2.47'), findsOneWidget);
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
    expect(find.text('Gita 2.47'), findsOneWidget);
  });
}
