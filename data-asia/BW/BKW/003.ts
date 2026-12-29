import { Card } from "../../../interfaces"
import Set from "../BKW"

const card: Card = {
	set: Set,
	name: { ja: "キバニア" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 60,
	types: ["Water"],

	description: { ja: "縄張りに 入って来た 相手を 集団で 攻撃。 鋭い キバは ボートの 底も かみきる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "かみつく" },
			damage: 20,
			cost: ["Water", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 604972,
				cardmarket: 567995,
			},
		},
	],
	rarity: "None",
	dexId: [318],
}

export default card
