import { Card } from "../../../interfaces"
import Set from "../SMP1"

const card: Card = {
	set: Set,
	name: { ja: "キバニア" },
	illustrator: "Hideki Ishikawa",
	category: "Pokemon",
	hp: 50,
	types: ["Water"],

	description: { ja: "群れごとに テリトリーを 持っている。 侵入する 者は 容赦なく キバを むきだしにして 襲いかかる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "かみつく" },
			damage: 10,
			cost: ["Water"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 565124 },
		},
	],
	regulationMark: "A",
	rarity: "None",
	dexId: [318],
}

export default card
