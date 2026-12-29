import { Card } from "../../../interfaces"
import Set from "../BW1b"

const card: Card = {
	set: Set,
	name: { ja: "ミネズミ" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],

	description: { ja: "警戒心が 強く 交替で 巣穴の まわりを 見張り続ける。 見張りが いないと 不安なのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ひっさつまえば" },
			damage: 30,
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げウラなら、このワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569974,
				tcgplayer: 600870,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 569974,
				tcgplayer: 600870,
			},
		},
	],
	rarity: "Common",
	dexId: [504],
}

export default card
