import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "ディアンシー" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 90,
	types: ["Fairy"],

	description: { ja: "メレシーの 突然変異。 ピンク色に 輝く 体は 世界一 美しいと 言われる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "きらめく" },
			cost: ["Fairy"],
			effect: { ja: "次の相手の番、このワザを受けたポケモンがワザを使うとき、相手はコインを1回投げる。ウラならそのワザは失敗。" },
		},
		{
			name: { ja: "ダイヤストーム" },
			damage: 60,
			cost: ["Fairy", "Fairy", "Colorless"],
			effect: { ja: "自分の妖ポケモン全員のHPを、それぞれ「30」回復する。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			foil: "cracked-ice",
			thirdParty: {
				tcgplayer: 601959,
				cardmarket: 552969,
			},
		},
	],
	rarity: "Promo",
	dexId: [719],
}

export default card
