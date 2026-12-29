import { Card } from "../../../interfaces"
import Set from "../M7"

const card: Card = {
	set: Set,
	name: { ja: "レジギガス" },
	illustrator: "Gapao",
	category: "Pokemon",
	hp: 160,
	types: ["Colorless"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "はかいのてっつい" },
			damage: "120+",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "のぞむなら、自分の山札を上から10枚までトラッシュし、その枚数×10ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 735476 },
		},
	],
	regulationMark: "J",
	rarity: "Illustration rare",
	dexId: [486],
}

export default card
