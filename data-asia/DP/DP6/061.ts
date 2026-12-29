import { Card } from "../../../interfaces"
import Set from "../DP6"

const card: Card = {
	set: Set,
	name: { ja: "バンギラス" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 140,
	types: ["Darkness"],
	stage: "Stage2",
	evolveFrom: { ja: "サナギラス" },
	level: 61,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "くろいとうき" },
			effect: { ja: "相手のポケモンがポケパワーを使うたび、その効果のあと、自分のトラッシュの悪の基本エネルギーを1枚、このポケモンにつけてよい。" },
		},
	],

	attacks: [
		{
			name: { ja: "おしつぶす" },
			damage: "20×",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "自分のエネルギー×20ダメージ。" },
		},
		{
			name: { ja: "スピンテール" },
			cost: ["Darkness", "Darkness", "Darkness", "Darkness", "Darkness"],
			effect: { ja: "相手のポケモン全員に、それぞれ30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+30" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 4,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690620,
				tcgplayer: 608231,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 690620 },
		},
	],
	rarity: "Rare",
	dexId: [248],
}

export default card
