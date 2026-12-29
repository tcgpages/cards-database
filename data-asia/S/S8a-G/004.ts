import { Card } from "../../../interfaces"
import Set from "../S8a-G"

const card: Card = {
	set: Set,
	name: { ja: "ライチュウ" },
	illustrator: "Hasuno",
	category: "Pokemon",
	hp: 130,
	types: ["Lightning"],

	description: { ja: "長い しっぽが アースになって 身を 守るため 自分自身は 高電圧にも 痺れないのだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "ピカチュウ" },

	attacks: [
		{
			name: { ja: "コッペパンチ" },
			damage: 40,
			cost: ["Colorless"],
		},
		{
			name: { ja: "マッハボルト" },
			damage: 120,
			cost: ["Lightning", "Lightning", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["25th-celebration"],
			thirdParty: { tcgplayer: 647445 },
		},
	],
	regulationMark: "D",
	rarity: "None",
	dexId: [26],
}

export default card
