import { Card } from "../../../interfaces"
import Set from "../LL"

const card: Card = {
	set: Set,
	name: { ja: "ジバコイル" },
	illustrator: "Noriko Hotta",
	category: "Pokemon",
	hp: 140,
	types: ["Lightning"],
	stage: "Stage2",
	evolveFrom: { ja: "レアコイル" },

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "でんじドロー" },
			effect: { ja: "自分の番に1回使える。自分の手札が6枚になるように、自分の山札からカードを引く。このパワーは、このポケモンが特殊状態なら使えない。" },
		},
	],

	attacks: [
		{
			name: { ja: "ロストバーン" },
			damage: "50×",
			cost: ["Lightning", "Colorless"],
			effect: { ja: "自分のポケモンについているエネルギーを好きなだけロストゾーンにおき、そのエネルギーの枚数×50ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 668945,
				tcgplayer: 608630,
			},
		},
	],
	rarity: "Rare PRIME",
	dexId: [462],
	suffix: "Prime",
}

export default card
