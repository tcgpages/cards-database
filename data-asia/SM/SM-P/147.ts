import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "アローラ ロコン" },
	illustrator: "booota",
	category: "Pokemon",
	hp: 60,
	types: ["Water"],

	description: { ja: "マイナス５０度の 冷気を 吐く。 アローラの老人は ケオケオという 昔の 名前で 呼ぶことも。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ゆきあつめ" },
			cost: ["Water"],
			effect: { ja: "ウラが出るまでコインを投げ、オモテの数ぶん、自分の山札を引く。" },
		},
		{
			name: { ja: "かじる" },
			damage: 20,
			cost: ["Water", "Colorless"],
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 598224 },
		},
	],
	regulationMark: "A",
	rarity: "Promo",
	dexId: [37],
}

export default card
