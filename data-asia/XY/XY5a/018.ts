import { Card } from "../../../interfaces"
import Set from "../XY5a"

const card: Card = {
	set: Set,
	name: { ja: "アチャモ" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 50,
	types: ["Fire"],

	description: { ja: "体内で 炎が 燃えているので 抱きしめると とても 温かい。 １０００度の 火の玉を 飛ばす。" },
	stage: "Basic",

	abilities: [
		{
			type: "Ancient Trait",
			name: { ja: "Ω（オメガ）連打" },
			effect: { ja: "このポケモンは、ワザを2回連続で使える。（1回目で相手のバトルポケモンがきぜつしたなら、次のポケモンが出た後、2回目を使う。）" },
		},
	],

	attacks: [
		{
			name: { ja: "フレアボーナス" },
			cost: ["Fire"],
			effect: { ja: "自分の手札から炎エネルギーを1枚選び、トラッシュする。その後、自分の山札を2枚引く。" },
		},
		{
			name: { ja: "かぎづめ" },
			damage: 20,
			cost: ["Fire"],
			effect: { ja: "コインを1回投げウラなら、このワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563852,
				tcgplayer: 603712,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563852 },
		},
	],
	rarity: "Common",
	dexId: [255],
}

export default card
