import { Card } from "../../../interfaces"
import Set from "../DP1b"

const card: Card = {
	set: Set,
	name: { ja: "ロゼリア" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 70,
	types: ["Grass"],

	description: { ja: "きれいな みずを のんで そだった ロゼリアは いろあざやかな はなを さかせる ことで しられている。" },
	stage: "Basic",
	level: 31,

	attacks: [
		{
			name: { ja: "どくびし" },
			cost: ["Grass"],
			effect: { ja: "相手をどくにする。自分が「スボミー」から進化しているなら、相手に10ダメージ。" },
		},
		{
			name: { ja: "あまいとげ" },
			damage: 10,
			cost: ["Grass", "Grass"],
			effect: { ja: "相手をねむりにする。自分のポケモン1匹から、ダメージカウンターを2個とる。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
		},
		{ type: "normal" },
	],
	rarity: "Common",
	dexId: [315],
}

export default card
