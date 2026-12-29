import { Card } from "../../../interfaces"
import Set from "../BTV"

const card: Card = {
	set: Set,
	name: { ja: "ビクティニ" },
	illustrator: "Naoki Saito",
	category: "Pokemon",
	hp: 70,
	types: ["Fire"],

	description: { ja: "勝利を もたらす ポケモン。 ビクティニを 連れた トレーナーは どんな 勝負にも 勝てるという。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "Ｖジェネレート" },
			damage: 100,
			cost: ["Fire", "Colorless"],
			effect: { ja: "自分のベンチポケモンが5匹いないなら、このワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 604656 },
		},
	],
	rarity: "None",
	dexId: [494],
}

export default card
