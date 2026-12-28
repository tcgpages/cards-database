import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "デデンネ" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 70,
	types: ["Fairy"],

	description: { ja: "ヒゲが アンテナの 役割。 電波を 送受信して 遠くの 仲間と 連絡を 取り合うのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ほっぺすりすり" },
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
		{
			name: { ja: "スパイラルドレイン" },
			damage: 60,
			cost: ["Fairy", "Colorless", "Colorless"],
			effect: { ja: "このポケモンのHPを「20」回復する。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 601918,
				cardmarket: 552744,
			},
		},
	],
	rarity: "Promo",
	dexId: [702],
}

export default card
