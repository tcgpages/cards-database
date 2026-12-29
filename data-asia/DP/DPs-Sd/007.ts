import { Card } from "../../../interfaces"
import Set from "../DPs-Sd"

const card: Card = {
	set: Set,
	name: { ja: "ディアルガ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 100,
	types: ["Metal"],
	stage: "Basic",
	level: 70,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "ときのオーラ" },
			effect: { ja: "このポケモンがバトル場にいるかぎり、相手プレイヤーは、手札から「ポケモン」を出して、バトルポケモンを進化させられない。" },
		},
	],

	attacks: [
		{
			name: { ja: "メタルバーン" },
			damage: 100,
			cost: ["Metal", "Metal", "Colorless", "Colorless"],
			effect: { ja: "自分の鋼エネルギーをすべてトラッシュ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+20" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: { cardmarket: 690538 },
		},
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690538,
				tcgplayer: 609075,
			},
		},
	],
	rarity: "None",
	dexId: [483],
}

export default card
