import { Card } from "../../../interfaces"
import Set from "../S1H"

const card: Card = {
	set: Set,
	name: { ja: "カムカメ" },
	illustrator: "Mina Nakai",
	category: "Pokemon",
	hp: 80,
	types: ["Water"],

	description: { ja: "頭の ツノは 岩の 硬さ。 ツノで 戦い ひるんだ 隙に パクリと 噛みつき 離さない。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "かみつく" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
		},
		{
			name: { ja: "みずでっぽう" },
			damage: 50,
			cost: ["Water", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568440 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [833],
}

export default card
