import { Card } from "../../../interfaces"
import Set from "../SVJL"

const card: Card = {
	set: Set,
	name: { ja: "ビーダル" },
	illustrator: "OKACHEKE",
	category: "Pokemon",
	hp: 120,
	types: ["Colorless"],

	description: { ja: "川を 木の幹や 泥の ダムで  せき止めて 住処を 作る。  働き者として 知られている。" },
	stage: "Stage1",
	evolveFrom: { ja: "ビッパ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "はたらくまえば" },
			effect: { ja: "自分の番に1回使える。自分の手札が5枚になるように、山札を引く。" },
		},
	],

	attacks: [
		{
			name: { ja: "テールスマッシュ" },
			damage: 100,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、このワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 770862,
				tcgplayer: 588629,
			},
		},
	],
	regulationMark: "F",
	rarity: "None",
	dexId: [400],
}

export default card
