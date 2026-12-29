import { Card } from "../../../interfaces"
import Set from "../S10b"

const card: Card = {
	set: Set,
	name: { ja: "ミュウツーVSTAR" },
	illustrator: "PLANETA Mochizuki",
	category: "Pokemon",
	hp: 280,
	types: ["Psychic"],
	stage: "VSTAR",
	evolveFrom: { ja: "ミュウツーV" },

	attacks: [
		{
			name: { ja: "サイコパージ" },
			damage: "90×",
			cost: ["Psychic", "Colorless"],
			effect: { ja: "自分の場のポケモンについている超エネルギーを3枚までトラッシュし、その枚数×90ダメージ。" },
		},
		{
			name: { ja: "スターレイド" },
			cost: ["Psychic", "Colorless"],
			effect: { ja: "相手の「ポケモンV」全員に、それぞれ120ダメージ。このワザのダメージは弱点・抵抗力を計算しない。［対戦中、自分はVSTARパワーを1回しか使えない。］" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 576712 },
		},
	],
	regulationMark: "F",
	rarity: "Secret Rare",
	dexId: [150],
}

export default card
