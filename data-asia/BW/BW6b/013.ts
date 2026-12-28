import { Card } from "../../../interfaces"
import Set from "../BW6b"

const card: Card = {
	set: Set,
	name: { ja: "カメール" },
	illustrator: "Mizue",
	category: "Pokemon",
	hp: 80,
	types: ["Water"],

	description: { ja: "１万年の 寿命を 持つと 言われている。 ふさふさの しっぽは 長生きの シンボルとして人気。" },
	stage: "Stage1",
	evolveFrom: { ja: "ゼニガメ" },

	attacks: [
		{
			name: { ja: "からにこもる" },
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、次の相手の番、このポケモンはワザのダメージを受けない。" },
		},
		{
			name: { ja: "たきのぼり" },
			damage: 60,
			cost: ["Water", "Water", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 568420,
				tcgplayer: 601635,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 568420,
				tcgplayer: 601635,
			},
		},
	],
	rarity: "Common",
	dexId: [8],
}

export default card
