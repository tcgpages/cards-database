import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "ロコン" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 60,
	types: ["Fire"],

	description: { ja: "ほのおの たまを あやつる。 せいちょうすると 6ほんの しっぽは さきが わかれて さらに ふえる。" },
	stage: "Basic",
	level: 16,

	attacks: [
		{
			name: { ja: "ほのおのみたま" },
			damage: 20,
			cost: ["Fire", "Fire"],
			effect: { ja: "相手のベンチポケモン1匹にも、10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Water", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 699012,
				tcgplayer: 605798,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 699012,
				tcgplayer: 605798,
			},
		},
	],
	rarity: "Common",
	dexId: [37],
}

export default card
