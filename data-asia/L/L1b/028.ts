import { Card } from "../../../interfaces"
import Set from "../L1b"

const card: Card = {
	set: Set,
	name: { ja: "デリバード" },
	illustrator: "sui",
	category: "Pokemon",
	hp: 70,
	types: ["Water"],

	description: { ja: "きりたった がけの さきにある すで まつ ヒナたちのため 1にちじゅう エサを はこんでいる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "スノーギフト" },
			cost: ["Water"],
			effect: { ja: "自分のポケモンについている水エネルギーの合計ぶん、自分の山札からカードを引く。" },
		},
		{
			name: { ja: "あられ" },
			cost: ["Water", "Colorless"],
			effect: { ja: "相手のポケモン全員に、それぞれ10ダメージ。［ベンチへのダメージは弱点・抵抗力の計算をしない。］" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 670021,
				tcgplayer: 608263,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 670021 },
		},
	],
	rarity: "Uncommon",
	dexId: [225],
}

export default card
