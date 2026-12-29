import { Card } from "../../../interfaces"
import Set from "../S3a"

const card: Card = {
	set: Set,
	name: { ja: "ライボルト" },
	illustrator: "SATOSHI NAKAI",
	category: "Pokemon",
	hp: 120,
	types: ["Lightning"],

	description: { ja: "電気で 筋肉を 刺激するので 素早く 動ける。 筋肉痛も 電気で ほぐすので すぐ 治る。" },
	stage: "Stage1",
	evolveFrom: { ja: "ラクライ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "ハイスピード" },
			effect: { ja: "自分の番に、このカードを手札から出して進化させたとき、1回使える。自分の山札を3枚引く。" },
		},
	],

	attacks: [
		{
			name: { ja: "ライトニングボール" },
			damage: 100,
			cost: ["Lightning", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 571950 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
	dexId: [310],
}

export default card
