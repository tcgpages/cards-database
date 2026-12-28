import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "ドータクン" },
	illustrator: "match",
	category: "Pokemon",
	hp: 90,
	types: ["Metal"],

	description: { ja: "雨雲を 呼べる ポケモンとして 大昔から まつられていた。 ときどき 地面に 埋められている。" },
	stage: "Stage1",
	evolveFrom: { ja: "ドーミラー" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "メタルチェーン" },
			effect: { ja: "自分のトラッシュから鋼エネルギーを1枚選び、ベンチポケモンにつける。この特性は、自分の番に1回使える。" },
		},
	],

	attacks: [
		{
			name: { ja: "ぶちかます" },
			damage: 60,
			cost: ["Metal", "Metal", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 3,

	variants: [{ type: "normal" }],
	rarity: "Promo",
	dexId: [437],
}

export default card
