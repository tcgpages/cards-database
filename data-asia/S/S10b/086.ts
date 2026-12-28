import { Card } from "../../../interfaces"
import Set from "../S10b"

const card: Card = {
	set: Set,
	name: { ja: "カイリューVSTAR" },
	illustrator: "PLANETA Tsuji",
	category: "Pokemon",
	hp: 280,
	types: ["Dragon"],
	stage: "VSTAR",
	evolveFrom: { ja: "カイリューV" },

	attacks: [
		{
			name: { ja: "ギガインパクト" },
			damage: 250,
			cost: ["Water", "Lightning", "Colorless", "Colorless"],
			effect: { ja: "次の自分の番、このポケモンはワザが使えない。" },
		},
		{
			name: { ja: "ドラゴニックスター" },
			cost: ["Colorless"],
			effect: {
				ja: "自分の山札を上から12枚見て、その中から水または雷エネルギーを好きなだけ選び、自分のポケモンに好きなようにつける。残りのカードは山札にもどして切る。［対戦中、自分はVSTARパワーを1回しか使えない。］",
			},
		},
	],

	weaknesses: [],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 576688 },
		},
	],
	regulationMark: "F",
	rarity: "Hyper rare",
	dexId: [149],
}

export default card
