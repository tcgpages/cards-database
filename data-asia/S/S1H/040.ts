import { Card } from "../../../interfaces"
import Set from "../S1H"

const card: Card = {
	set: Set,
	name: { ja: "コマタナ" },
	illustrator: "Motofumi Fujiwara",
	category: "Pokemon",
	hp: 70,
	types: ["Metal"],

	description: { ja: "キリキザンを ボスとした 群れを つくる。 群れを 率いる ことを 夢見て 日々 鍛錬を 積む。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "きる" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "メタルクロー" },
			damage: 20,
			cost: ["Metal", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Grass", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568480 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [624],
}

export default card
