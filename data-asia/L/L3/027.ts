import { Card } from "../../../interfaces"
import Set from "../L3"

const card: Card = {
	set: Set,
	name: { ja: "マルマイン" },
	illustrator: "Hideaki Hakozaki",
	category: "Pokemon",
	hp: 90,
	types: ["Lightning"],
	stage: "Stage1",
	evolveFrom: { ja: "ビリリダマ" },

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "エネエネダイナマイト" },
			effect: {
				ja: "自分の番に1回使えて、使ったら、このポケモンをきぜつさせる。自分の山札を上から7枚見て、その中のエネルギーを好きなだけ選び、自分のポケモンに好きなようにつける。残りのカードはトラッシュ。このパワーは、このポケモンが特殊状態なら使えない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "ギガスパーク" },
			damage: 30,
			cost: ["Lightning", "Colorless"],
			effect: { ja: "相手のベンチポケモン2匹にも、それぞれ10ダメージ。［ベンチへのダメージは弱点・抵抗力の計算をしない。］" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 668812,
				tcgplayer: 608403,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 668812 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 668812 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 668812 },
		},
	],
	rarity: "Rare PRIME",
	dexId: [101],
	suffix: "Prime",
}

export default card
