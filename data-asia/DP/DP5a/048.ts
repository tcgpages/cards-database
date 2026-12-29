import { Card } from "../../../interfaces"
import Set from "../DP5a"

const card: Card = {
	set: Set,
	name: { ja: "グラードン" },
	illustrator: "Kazuaki Aihara",
	category: "Pokemon",
	hp: 100,
	types: ["Fighting"],

	description: { ja: "おおむかし カイオーガとの しとうの すえに ちかマグマの なかで ねむっていた ポケモン。" },
	stage: "Basic",
	level: 45,

	attacks: [
		{
			name: { ja: "ひでり" },
			cost: [],
			effect: { ja: "自分の手札の闘の基本エネルギーを2枚まで選び、自分のポケモン1匹につける。" },
		},
		{
			name: { ja: "だいじしん" },
			damage: 100,
			cost: ["Fighting", "Fighting", "Colorless"],
			effect: { ja: "自分の闘エネルギーを2個トラッシュし、自分のベンチポケモン全員にも、それぞれ10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698497,
				tcgplayer: 606903,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698497,
				tcgplayer: 606903,
			},
		},
	],
	rarity: "Rare",
	dexId: [383],
}

export default card
