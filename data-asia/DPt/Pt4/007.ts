import { Card } from "../../../interfaces"
import Set from "../Pt4"

const card: Card = {
	set: Set,
	name: { ja: "ジュカイン" },
	illustrator: "Reiko Tanoue",
	category: "Pokemon",
	hp: 120,
	types: ["Grass"],
	stage: "Stage2",
	evolveFrom: { ja: "ジュプトル" },
	level: 57,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "みどりのこきゅう" },
			effect: { ja: "このポケモンに、手札から草エネルギーをつけるたび、このポケモンのダメージカウンターを2個とる。" },
		},
	],

	attacks: [
		{
			name: { ja: "リーフブラスト" },
			damage: "20×",
			cost: ["Grass"],
			effect: { ja: "自分の草エネルギー×20ダメージ。" },
		},
		{
			name: { ja: "どくのツメ" },
			damage: 60,
			cost: ["Grass", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "相手をどくにする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+30" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 676140,
				tcgplayer: 607717,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 676140 },
		},
	],
	rarity: "Rare",
	dexId: [254],
}

export default card
