import { Card } from "../../../interfaces"
import Set from "../M7"

const card: Card = {
	set: Set,
	name: { ja: "レジギガス" },
	illustrator: "bee4",
	category: "Pokemon",
	hp: 160,
	types: ["Colorless"],

	description: { ja: "特殊な 氷山や 岩石 マグマから  自分の 姿に 似た ポケモンを  つくったと 言われる。" },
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
			thirdParty: { tcgplayer: 735238 },
		},
	],
	regulationMark: "J",
	rarity: "Rare",
	dexId: [486],
}

export default card
