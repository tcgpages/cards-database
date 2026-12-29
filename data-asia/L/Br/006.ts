import { Card } from "../../../interfaces"
import Set from "../Br"

const card: Card = {
	set: Set,
	name: { ja: "ルカリオ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 90,
	types: ["Fighting"],

	description: { ja: "はどうを キャッチする ことで みえない あいての すがたでも みえると いわれている。" },
	stage: "Stage1",
	evolveFrom: { ja: "リオル" },

	attacks: [
		{
			name: { ja: "ビルドアップ" },
			damage: 30,
			cost: ["Colorless"],
			effect: { ja: "次の自分の番、このポケモンが使うワザのダメージは「+30」される。" },
		},
		{
			name: { ja: "マグナムパンチ" },
			damage: 50,
			cost: ["Fighting", "Fighting"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 669909,
				tcgplayer: 609443,
			},
		},
	],
	rarity: "None",
	dexId: [448],
}

export default card
