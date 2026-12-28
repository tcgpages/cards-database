import { Card } from "../../../interfaces"
import Set from "../DP4b"

const card: Card = {
	set: Set,
	name: { ja: "ハンテール" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],

	description: { ja: "しんかいに せいそくする ポケモン。 こざかなの かたちをした しっぽで えものを おびきよせ つかまえる。" },
	stage: "Stage1",
	evolveFrom: { ja: "パールル" },
	level: 33,

	attacks: [
		{
			name: { ja: "こわいかお" },
			cost: [],
			effect: { ja: "コインを1回投げオモテなら、次の相手の番、このワザを受けた相手は、ワザを使えず、にげるもできない。" },
		},
		{
			name: { ja: "おどしておとす" },
			damage: "30+",
			cost: ["Water", "Colorless"],
			effect: { ja: "自分に悪エネルギーがついているなら、20ダメージを追加し、相手の特殊エネルギーを1個トラッシュ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698614,
				tcgplayer: 606839,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698614,
				tcgplayer: 606839,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [367],
}

export default card
