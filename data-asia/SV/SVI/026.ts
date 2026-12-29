import { Card } from "../../../interfaces"
import Set from "../SVI"

const card: Card = {
	set: Set,
	name: { ja: "クエスパトラ" },
	illustrator: "Ryota Murayama",
	category: "Pokemon",
	hp: 130,
	types: ["Psychic"],

	description: { ja: "大きな 瞳から サイコパワーを 浴びせて 相手を 動けなくする。 見かけによらず 気性は 荒い。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヒラヒナ" },

	attacks: [
		{
			name: { ja: "サイコフラッシュ" },
			damage: 50,
			cost: ["Psychic"],
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 761046,
				tcgplayer: 593388,
			},
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [956],
}

export default card
