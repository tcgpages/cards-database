import { Card } from "../../../interfaces"
import Set from "../WCS23"

const card: Card = {
	set: Set,
	name: { ja: "タイカイデン" },
	illustrator: "Pani Kobayashi",
	category: "Pokemon",
	hp: 120,
	types: ["Lightning"],

	description: { ja: "のど袋を ふくらませて 電気を 増幅させる。 風に 乗って １日で ７００キロを 飛行する。" },
	stage: "Stage1",
	evolveFrom: { ja: "カイデン" },

	attacks: [
		{
			name: { ja: "つつく" },
			damage: 20,
			cost: ["Colorless"],
		},
		{
			name: { ja: "ジェットウイング" },
			damage: 150,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "次の自分の番、このポケモンはワザが使えない。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 0,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 723877,
				tcgplayer: 593332,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
	dexId: [941],
}

export default card
