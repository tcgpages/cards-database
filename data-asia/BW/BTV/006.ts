import { Card } from "../../../interfaces"
import Set from "../BTV"

const card: Card = {
	set: Set,
	name: { ja: "エモンガ" },
	illustrator: "Naoki Saito",
	category: "Pokemon",
	hp: 70,
	types: ["Lightning"],

	description: { ja: "森の 木の上で 暮らす。 マントのような 膜の 内側を 放電 させながら 滑空する。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "エレキチェイン" },
			damage: "10+",
			cost: ["Lightning"],
			effect: { ja: "自分のベンチに雷ポケモンがいるなら、20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 604661 },
		},
		{ type: "holo" },
	],
	rarity: "None",
	dexId: [587],
}

export default card
