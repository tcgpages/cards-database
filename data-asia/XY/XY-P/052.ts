import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "イベルタル" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 130,
	types: ["Darkness"],

	description: { ja: "翼と 尾羽を 広げて 赤く 輝くとき 生き物の 命を 吸い取る 伝説の ポケモン。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "エアクラッシュ" },
			damage: 50,
			cost: ["Darkness", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンについているエネルギーを1個選び、トラッシュする。" },
		},
		{
			name: { ja: "はかいのつばさ" },
			damage: "80+",
			cost: ["Darkness", "Darkness", "Colorless", "Colorless"],
			effect: { ja: "相手の場に「ゼルネアス（EXをふくむ）」がいるなら、40ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			foil: "cracked-ice",
			thirdParty: {
				tcgplayer: 601957,
				cardmarket: 552959,
			},
		},
	],
	rarity: "Promo",
	dexId: [717],
}

export default card
