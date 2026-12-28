import { Card } from "../../../interfaces"
import Set from "../MMB-S"

const card: Card = {
	set: Set,
	name: { ja: "デデンネ" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 70,
	types: ["Lightning"],

	description: { ja: "ヒゲが アンテナの 役割。 電波を 送受信して 遠くの 仲間と 連絡を 取り合うのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "なかまづくり" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札からたねポケモンを2枚まで選び、ベンチに出す。そして山札を切る。" },
		},
		{
			name: { ja: "エネショート" },
			damage: "20×",
			cost: ["Colorless"],
			effect: { ja: "相手のバトルポケモンについているエネルギーの数×20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 792331,
				tcgplayer: 606462,
			},
		},
	],
	rarity: "None",
	dexId: [702],
}

export default card
