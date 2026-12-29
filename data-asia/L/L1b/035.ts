import { Card } from "../../../interfaces"
import Set from "../L1b"

const card: Card = {
	set: Set,
	name: { ja: "ゴルバット" },
	illustrator: "kawayoo",
	category: "Pokemon",
	hp: 80,
	types: ["Psychic"],

	description: { ja: "300シーシーの ちを すえるが いちどに すいすぎると からだが おもたくなって ふらふら する。" },
	stage: "Stage1",
	evolveFrom: { ja: "ズバット" },

	attacks: [
		{
			name: { ja: "くろいまなざし" },
			damage: 20,
			cost: ["Psychic"],
			effect: { ja: "次の相手の番、このワザを受けた相手のバトルポケモンは、にげられない。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 670028,
				tcgplayer: 608270,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: {
				cardmarket: 670028,
				tcgplayer: 608341,
			},
		},
	],
	rarity: "Common",
	dexId: [42],
}

export default card
