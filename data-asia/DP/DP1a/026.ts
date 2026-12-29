import { Card } from "../../../interfaces"
import Set from "../DP1a"

const card: Card = {
	set: Set,
	name: { ja: "トサキント" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 60,
	types: ["Water"],

	description: { ja: "おびれを ドレスのように ゆらして ゆうがに およぐ すがたは まるで すいちゅうの じょおう。" },
	stage: "Basic",
	level: 14,

	attacks: [
		{
			name: { ja: "つのでつく" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "とっしん" },
			damage: 30,
			cost: ["Water", "Colorless"],
			effect: { ja: "自分にも10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+10" }],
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
	dexId: [118],
}

export default card
