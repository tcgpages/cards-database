import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "スイクン" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 120,
	types: ["Water"],

	description: { ja: "一瞬で 汚く 濁った 水も 清める 力を 持つ。 北風の 生まれ変わり という。" },
	stage: "Basic",

	abilities: [
		{
			type: "Ability",
			name: { ja: "かぜのまもり" },
			effect: { ja: "このポケモンがバトル場にいるかぎり、自分のポケモン全員は、相手のポケモンが使うワザの効果を受けない。（すでに受けている効果はなくならない。）" },
		},
	],

	attacks: [
		{
			name: { ja: "オーロラビーム" },
			damage: 110,
			cost: ["Water", "Water", "Water"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 602109,
				cardmarket: 553733,
			},
		},
	],
	rarity: "Promo",
	dexId: [245],
}

export default card
