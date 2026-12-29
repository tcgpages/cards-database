import { Card } from "../../../interfaces"
import Set from "../DS"

const card: Card = {
	set: Set,
	name: { ja: "オノンド" },
	illustrator: "match",
	category: "Pokemon",
	hp: 80,
	types: ["Dragon"],

	description: { ja: "大岩を 砕く キバを 持つ。 縄張りを 巡る オノンドたちの 争いは 非常に 激しい。" },
	stage: "Stage1",
	evolveFrom: { ja: "キバゴ" },

	attacks: [
		{
			name: { ja: "ひっかく" },
			damage: 20,
			cost: ["Metal", "Colorless"],
		},
		{
			name: { ja: "するどいキバ" },
			damage: 40,
			cost: ["Fighting", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Dragon", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569202,
				tcgplayer: 602836,
			},
		},
	],
	rarity: "None",
	dexId: [611],
}

export default card
