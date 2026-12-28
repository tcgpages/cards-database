import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "ポケテレのADピカチュウ" },
	category: "Pokemon",
	hp: 70,
	types: ["Lightning"],

	description: { ja: "軽快な フットワークで バリバリ 仕事を こなす！ ピッカピカの 新米ＡＤ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ポケテレチャレンジ" },
			cost: ["Lightning"],
			effect: { ja: "ウラが出るまでコインを投げ、オモテの数ぶん、自分の山札を引く。" },
		},
		{
			name: { ja: "でんこうせっか" },
			damage: "10+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 601961,
				cardmarket: 552979,
			},
		},
	],
	rarity: "Promo",
	dexId: [25],
}

export default card
