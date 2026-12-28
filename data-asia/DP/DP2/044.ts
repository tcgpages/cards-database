import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "ケイコウオ" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 50,
	types: ["Water"],

	description: { ja: "たいようを いっぱいに あびた おびれの もようは くらくなると あざやかな いろで ひかりだす。" },
	stage: "Basic",
	level: 12,

	attacks: [
		{
			name: { ja: "ゆうがにおよぐ" },
			cost: ["Water"],
			effect: { ja: "コインを1回投げオモテなら、次の相手の番、自分はワザによるダメージや効果を受けない。" },
		},
		{
			name: { ja: "たいあたり" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 699038 },
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 699038,
				tcgplayer: 605774,
			},
		},
	],
	rarity: "Common",
	dexId: [456],
}

export default card
