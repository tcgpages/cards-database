import { Card } from "../../../interfaces"
import Set from "../Pt2"

const card: Card = {
	set: Set,
	name: { ja: "サンダース" },
	illustrator: "Hajime Kusajima",
	category: "Pokemon",
	hp: 80,
	types: ["Lightning"],
	stage: "Stage1",
	evolveFrom: { ja: "イーブイ" },
	level: 43,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "ネオテニー" },
			effect: {
				ja: "自分の番に1回使える。このポケモンから「サンダース」のカードをはがし、退化させる。はがしたカードは、自分の手札にもどす。このパワーは、このポケモンが特殊状態なら使えない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "でんこうせっか" },
			damage: "10+",
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、30ダメージを追加。" },
		},
		{
			name: { ja: "エボルブサンダー" },
			damage: 50,
			cost: ["Lightning", "Colorless"],
			effect: { ja: "この番に、自分が「イーブイ」から進化していたなら、相手のベンチポケモン全員にも、それぞれ10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+20" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678108,
				tcgplayer: 607190,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 678108 },
		},
	],
	rarity: "Rare",
	dexId: [135],
}

export default card
