import { Card } from "../../../interfaces"
import Set from "../Pt3"

const card: Card = {
	set: Set,
	name: { ja: "プラスル" },
	illustrator: "Yuka Morii",
	category: "Pokemon",
	hp: 60,
	types: ["Lightning"],
	stage: "Basic",
	level: 33,

	attacks: [
		{
			name: { ja: "よくばりドロー" },
			cost: [],
			effect: {
				ja: "自分の手札の枚数が、相手の手札の枚数より1枚ぶん多くなるように、自分の山札からカードを引く。（カードを引く前に、自分の手札の枚数が相手より多いなら、このワザは失敗。）",
			},
		},
		{
			name: { ja: "ハンドチャージ" },
			damage: 10,
			cost: ["Lightning"],
			effect: { ja: "自分の手札の雷エネルギーを1枚、自分のポケモンにつける。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+10" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 677578,
				tcgplayer: 607433,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 677578 },
		},
	],
	rarity: "Rare",
	dexId: [311],
}

export default card
