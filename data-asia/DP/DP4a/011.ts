import { Card } from "../../../interfaces"
import Set from "../DP4a"

const card: Card = {
	set: Set,
	name: { ja: "バシャーモ" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 130,
	types: ["Fire"],

	description: { ja: "てくびから ふきだした ほのおで こぶしを つつみこんだ パンチは あいてを くろこげに してしまう。" },
	stage: "Stage2",
	evolveFrom: { ja: "ワカシャモ" },
	level: 56,

	attacks: [
		{
			name: { ja: "ほのおのまい" },
			damage: 30,
			cost: ["Colorless"],
			effect: { ja: "自分のトラッシュの炎エネルギーを1枚、自分のポケモンにつける。" },
		},
		{
			name: { ja: "フレイムキック" },
			cost: ["Fire", "Fire", "Colorless"],
			effect: { ja: "自分の炎エネルギーを2個トラッシュし、相手のポケモン1匹に、80ダメージ。" },
		},
	],

	weaknesses: [{ type: "Water", value: "+30" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698671,
				tcgplayer: 606747,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 698671,
				tcgplayer: 606747,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [257],
}

export default card
