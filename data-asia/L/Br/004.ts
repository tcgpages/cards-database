import { Card } from "../../../interfaces"
import Set from "../Br"

const card: Card = {
	set: Set,
	name: { ja: "マイナン" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 60,
	types: ["Lightning"],

	description: { ja: "マイナンと プラスルの でんきは けつえきの ながれを よくして こりを ほぐす こうかが ある。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "なかまをよぶ" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札のポケモンを2枚まで、ベンチに出す。そして山札を切る。" },
		},
		{
			name: { ja: "タッグブースト" },
			damage: "10+",
			cost: ["Lightning"],
			effect: { ja: "自分のベンチに「プラスル」がいるなら、20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 669907,
				tcgplayer: 609448,
			},
		},
	],
	rarity: "None",
	dexId: [312],
}

export default card
