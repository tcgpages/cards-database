import { Card } from "../../../interfaces"
import Set from "../SZD"

const card: Card = {
	set: Set,
	name: { ja: "モノズ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 60,
	types: ["Dragon"],

	description: { ja: "目が 見えないため 体当たりしたり かみついて まわりを 探る。 体中 生傷が 絶えない。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ガードプレス" },
			damage: 10,
			cost: ["Darkness"],
			effect: { ja: "次の相手の番、このポケモンが受けるワザのダメージは「-10」される。" },
		},
		{
			name: { ja: "ずつき" },
			damage: 30,
			cost: ["Psychic", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Dragon", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 604879,
				cardmarket: 568982,
			},
		},
	],
	rarity: "None",
	dexId: [633],
}

export default card
