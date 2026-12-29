import { Card } from "../../../interfaces"
import Set from "../XY2"

const card: Card = {
	set: Set,
	name: { ja: "ゴローニャ" },
	illustrator: "Sumiyoshi Kizuki",
	category: "Pokemon",
	hp: 150,
	types: ["Fighting"],

	description: { ja: "山頂から ふもとまで 続く 溝は ゴローニャが 転がり落ちる 通り道なので 要注意。" },
	stage: "Stage2",
	evolveFrom: { ja: "ゴローン" },

	attacks: [
		{
			name: { ja: "ストーンエッジ" },
			damage: "60+",
			cost: ["Fighting", "Fighting", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、30ダメージを追加。" },
		},
		{
			name: { ja: "だいばくはつ" },
			damage: 150,
			cost: ["Fighting", "Fighting", "Colorless", "Colorless"],
			effect: { ja: "このポケモンにも100ダメージ。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564345,
				tcgplayer: 603356,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564345,
				tcgplayer: 603356,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [76],
}

export default card
