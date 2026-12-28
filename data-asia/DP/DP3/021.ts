import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "リザード" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 80,
	types: ["Fire"],

	description: { ja: "リザードが くらす いわやまを よなかに みあげると しっぽの ほのおが ほしのように みえる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヒトカゲ" },
	level: 29,

	attacks: [
		{
			name: { ja: "ほのおのキバ" },
			damage: 20,
			cost: ["Fire"],
			effect: { ja: "相手をやけどにする。" },
		},
		{
			name: { ja: "フレアテール" },
			damage: "50+",
			cost: ["Fire", "Fire", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、自分の炎エネルギーを1個トラッシュし、20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Water", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698789,
				tcgplayer: 605898,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698789,
				tcgplayer: 605898,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [5],
}

export default card
