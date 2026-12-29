import { Card } from "../../../interfaces"
import Set from "../SGI"

const card: Card = {
	set: Set,
	name: { ja: "オクタン" },
	illustrator: "KIYOTAKA OSHIYAMA",
	category: "Pokemon",
	hp: 110,
	types: ["Water"],

	description: { ja: "頑丈な 石頭。 吸盤つきの 脚を 絡ませ ひたすら 頭で 打ちすえる。" },
	stage: "Stage1",
	evolveFrom: { ja: "テッポウオ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "れんげきサーチ" },
			effect: {
				ja: "自分の番に1回使える。自分の山札から「れんげき」のカードを1枚選び、相手に見せて、手札に加える。そして山札を切る。この番、すでに別の「れんげきサーチ」を使っていたなら、この特性は使えない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "たきのぼり" },
			damage: 50,
			cost: ["Water", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 564260,
				tcgplayer: 593934,
			},
		},
	],
	regulationMark: "E",
	rarity: "None",
	dexId: [224],
}

export default card
