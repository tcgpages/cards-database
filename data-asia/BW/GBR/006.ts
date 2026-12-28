import { Card } from "../../../interfaces"
import Set from "../GBR"

const card: Card = {
	set: Set,
	name: { ja: "ガバイト" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 80,
	types: ["Dragon"],

	description: { ja: "光り輝く ものが 大好きで 洞くつの 中で 見つけた 宝を 自分の巣に ため込む。" },
	stage: "Stage1",
	evolveFrom: { ja: "フカマル" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "ドラゴンコール" },
			effect: { ja: "自分の山札から竜ポケモンを1枚選び、相手に見せてから、手札に加える。そして山札を切る。この特性は、自分の番に1回使える。" },
		},
	],

	attacks: [
		{
			name: { ja: "リューノスライス" },
			damage: 20,
			cost: ["Water", "Fighting"],
		},
	],

	weaknesses: [{ type: "Dragon", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 604859,
				cardmarket: 568963,
			},
		},
	],
	rarity: "None",
	dexId: [444],
}

export default card
