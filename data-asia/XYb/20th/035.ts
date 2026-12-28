import { Card } from "../../../interfaces"
import Set from "../20th"

const card: Card = {
	set: Set,
	name: { ja: "ゴローニャ" },
	illustrator: "Hasuno",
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
			type: "holo",
			thirdParty: {
				cardmarket: 563066,
				tcgplayer: 605216,
			},
		},
	],
	rarity: "None",
	dexId: [76],
}

export default card
