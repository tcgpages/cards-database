import { Card } from "../../../interfaces"
import Set from "../Br"

const card: Card = {
	set: Set,
	name: { ja: "ピカチュウ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 50,
	types: ["Lightning"],

	description: { ja: "かたい きのみも でんげきで やいて やわらかくしてから たべる ちえを もちあわせている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "たたきつける" },
			damage: "10×",
			cost: ["Colorless"],
			effect: { ja: "コインを2回投げ、オモテ×10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 669904,
				tcgplayer: 609446,
			},
		},
	],
	rarity: "None",
	dexId: [25],
}

export default card
