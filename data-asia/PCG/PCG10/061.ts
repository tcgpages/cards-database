import { Card } from "../../../interfaces"
import Set from "../PCG10"

const card: Card = {
	set: Set,
	name: { ja: "エアームドex" },
	illustrator: "Ryo Ueda",
	category: "Pokemon",
	hp: 100,
	types: ["Metal"],
	stage: "Basic",
	suffix: "ex",

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "メタルグラビティー" },
			effect: {
				ja: "残りHPが「40」以上の相手のバトルポケモンがにげるとき、相手プレイヤーは、そのポケモンにダメージカウンターを3個のせなければ、にげるができない。すでに自分の別のポケモンの「メタルグラビティー」がはたらいているなら、このボディーははたらかない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "ふきとばし" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手を相手のベンチポケモンと入れ替える。入れ替えるベンチポケモンは相手プレイヤーが選ぶ。" },
		},
		{
			name: { ja: "するどいはね" },
			damage: 60,
			cost: ["Metal", "Metal", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Grass", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 765736 },
		},
		{
			type: "holo",
			subtype: "unlimited",
			thirdParty: { cardmarket: 765736 },
		},
	],
	rarity: "Ultra Rare",
	dexId: [227],
}

export default card
