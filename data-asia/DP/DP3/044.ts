import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "トリトドン ひがしのうみ" },
	illustrator: "Kazuyuki Kano",
	category: "Pokemon",
	hp: 100,
	types: ["Water"],

	description: { ja: "ホネがなく グニャグニャの からだ。 からだの いちぶが ちぎれても すぐに さいせいされて もとどおり。" },
	stage: "Stage1",
	evolveFrom: { ja: "カラナクシ ひがしのうみ" },
	level: 43,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "しんとうあつ" },
			effect: {
				ja: "自分の場に「トリトドン にしのうみ」がいるなら、自分の番に1回使える。このポケモンのダメージカウンターを3個まで選び、自分の「トリトドン にしのうみ」1匹にのせ替える。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "ひきしお" },
			damage: "80-",
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "このワザのダメージは、自分のダメージカウンター×10ダメージぶん、小さくなる。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "+30" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 4,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698812,
				tcgplayer: 605918,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 698812 },
		},
	],
	rarity: "Holo Rare",
	dexId: [423],
}

export default card
