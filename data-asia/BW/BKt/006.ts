import { Card } from "../../../interfaces"
import Set from "../BKt"

const card: Card = {
	set: Set,
	name: { ja: "ガントル" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 90,
	types: ["Fighting"],

	description: { ja: "体内に 収まりきらず 漏れ出した エネルギーが かたまり オレンジ色の 結晶になった。" },
	stage: "Stage1",
	evolveFrom: { ja: "ダンゴロ" },

	attacks: [
		{
			name: { ja: "ずつき" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
		},
		{
			name: { ja: "ヘビーフォール" },
			damage: "60+",
			cost: ["Fighting", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加。ウラなら、このポケモンにも20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 605018,
				cardmarket: 569821,
			},
		},
	],
	rarity: "None",
	dexId: [525],
}

export default card
